import { create, findByEmail } from "../models/user.model.js";

export const addUser = async (data) => {
   return await create(data);
};

export const findUser = async (id) => {
  return await findByEmail(id);
}
