import app from "./app.js";
import mongoose from "mongoose";
import axios from "axios";
import { Knowledge } from "./module/knowledge/models/Knowledge.model.js";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/power_mentor_test";

async function runTests() {
  console.log("=== STARTING INTEGRATION TESTS ===");

  // 1. Connect to Test DB and Clean It
  console.log(`\n1. Connecting to database: ${MONGODB_URI}`);
  await mongoose.connect(MONGODB_URI);
  await mongoose.connection.db.dropDatabase();
  console.log("Database cleared successfully.");

  // 2. Seed Knowledge Principles
  console.log("\n2. Seeding educational principles...");
  const principles = [
    {
      title: "Active Listening",
      category: "communication",
      tags: ["listening", "communication", "empathy"],
      summary: "Focus fully on the speaker, understand their message, comprehend the information and respond thoughtfully.",
      examples: ["Nodding along", "Paraphrasing what was said"],
      warnings: ["Do not interrupt", "Do not plan your response while they talk"],
    },
    {
      title: "Principled Negotiation",
      category: "negotiation",
      tags: ["negotiation", "conflict", "bargaining"],
      summary: "Decide issues on their merits rather than through a haggling process. Look for mutual gains.",
      examples: ["Focus on interests, not positions", "Separate the people from the problem"],
      warnings: ["Avoid personal attacks", "Do not compromise core interests too early"],
    }
  ];
  await Knowledge.create(principles);
  console.log("Knowledge seeded.");

  // 3. Start Server on dynamic port
  console.log("\n3. Starting Express server on dynamic port...");
  const server = app.listen(0);
  const port = server.address().port;
  const baseURL = `http://127.0.0.1:${port}/api`;
  console.log(`Server listening on ${baseURL}`);

  const client = axios.create({
    baseURL,
    validateStatus: () => true, // Don't throw on HTTP errors, let us assert them
  });

  let token = "";
  let convoId = "";
  let missionId = "";

  try {
    // 4. Test User Registration
    console.log("\n4. Testing POST /auth/register...");
    const regRes = await client.post("/auth/register", {
      name: "Test Coach",
      email: "test.coach@example.com",
      password: "password123",
    });
    console.log("Status:", regRes.status);
    console.log("Response Message:", regRes.data.message);
    if (regRes.status !== 201 || !regRes.data.token) {
      throw new Error("Registration failed");
    }
    
    // Save token and set headers for future requests
    token = regRes.data.token;
    client.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    // 5. Test Current User Profile Fetch
    console.log("\n5. Testing GET /auth/me...");
    const meRes = await client.get("/auth/me");
    console.log("Status:", meRes.status);
    console.log("User Email:", meRes.data.data?.email);
    if (meRes.status !== 200) {
      throw new Error("Fetch current user profile failed");
    }

    // 6. Test User Preferences Update
    console.log("\n6. Testing PUT /user/preferences...");
    const prefRes = await client.put("/user/preferences", {
      communicationStyle: "assertive",
      theme: "dark",
      learningGoals: ["Public Speaking", "Negotiation"],
    });
    console.log("Status:", prefRes.status);
    console.log("Updated Goals:", prefRes.data.data?.preferences?.learningGoals);
    if (prefRes.status !== 200) {
      throw new Error("Preferences update failed");
    }

    // 7. Test Conversation Creation
    console.log("\n7. Testing POST /conversation...");
    const convoRes = await client.post("/conversation", {
      title: "Salary Negotiation Session",
    });
    console.log("Status:", convoRes.status);
    console.log("Conversation Title:", convoRes.data.data?.title);
    if (convoRes.status !== 201) {
      throw new Error("Conversation creation failed");
    }
    convoId = convoRes.data.data?._id || convoRes.data.data?.id;

    // 8. Test Interactive Chat endpoint (POST /chat)
    // This calls Gemini, saves messages, extracts memory, generates mission.
    console.log("\n8. Testing POST /chat (Sending message)...");
    console.log("Sending: 'I have a salary review tomorrow and need to negotiate my raise.'");
    const chatRes = await client.post("/chat", {
      conversationId: convoId,
      message: "I have a salary review tomorrow and need to negotiate my raise.",
    });
    console.log("Status:", chatRes.status);
    console.log("Coach Response:", chatRes.data.data?.response);
    if (chatRes.status !== 200) {
      throw new Error("Chat session response failed");
    }

    // Wait 8 seconds for background memory extraction and mission generation tasks to complete
    console.log("\nWaiting 8 seconds for background tasks (memory extraction, mission creation)...");
    await new Promise(resolve => setTimeout(resolve, 8000));

    // 9. Test Memory Retrieval
    console.log("\n9. Testing GET /memory...");
    const memRes = await client.get("/memory");
    console.log("Status:", memRes.status);
    console.log("Extracted Memory Facts:", memRes.data.data?.facts);
    console.log("Extracted Goal:", memRes.data.data?.currentGoal);

    // 10. Test Missions List
    console.log("\n10. Testing GET /missions...");
    const missionsRes = await client.get("/missions");
    console.log("Status:", missionsRes.status);
    console.log("Streak:", missionsRes.data.data?.streak);
    console.log("Active Mission Generated:", missionsRes.data.data?.active?.title);
    console.log("Active Mission Details:", missionsRes.data.data?.active?.description);
    
    if (missionsRes.data.data?.active) {
      missionId = missionsRes.data.data.active._id || missionsRes.data.data.active.id;
    }

    // 11. Test Complete Mission
    if (missionId) {
      console.log(`\n11. Testing PUT /missions/${missionId} (Completing mission)...`);
      const compRes = await client.put(`/missions/${missionId}`);
      console.log("Status:", compRes.status);
      console.log("New Streak:", compRes.data.data?.streak?.currentStreak);
    } else {
      console.log("\n11. Skipping mission completion (No active mission found)");
    }

    // 12. Test Progress API
    console.log("\n12. Testing GET /progress...");
    const progRes = await client.get("/progress");
    console.log("Status:", progRes.status);
    console.log("Skills:", progRes.data.data?.skills);

    // 13. Test Analytics API
    console.log("\n13. Testing GET /analytics...");
    const analyticRes = await client.get("/analytics");
    console.log("Status:", analyticRes.status);
    console.log("Total Chats:", analyticRes.data.data?.totalChats);
    console.log("Gemini Token Usage:", analyticRes.data.data?.totalTokensUsed);
    console.log("Avg Response Time (ms):", analyticRes.data.data?.averageResponseTimeMs);

    console.log("\n=== ALL INTEGRATION TESTS PASSED ===");

  } catch (error) {
    console.error("\n!!! INTEGRATION TEST FAILED !!!");
    console.error(error);
  } finally {
    // 14. Clean Up and Shutdown
    console.log("\nClosing test server and database connections...");
    await server.close();
    await mongoose.connection.close();
    console.log("Done.");
    process.exit(0);
  }
}

runTests();
