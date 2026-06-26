import User from "./User.model.js";

export const findUser = async (email) => {
  try {
    return await User.findOne({ email });
  } catch (err) {
    throw err;
  }
};

export const createNewUser = async ({ name, email, password }) => {
  try {
    return await User.create({ name, email, password });
  } catch (err) {
    throw err;
  }
};

export const getUser = async (id) => {
  try {
    return await User.findById(id);
  } catch (err) {
    throw err;
  }
};
