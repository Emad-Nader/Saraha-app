import { User } from '../../common/db/user.model.js';

export async function findUserByEmail(email) {
  return await User.findOne({ email });
}

export async function createUser(userName, email, hashedPassword) {
  const user = new User({
    userName: userName,
    email: email,
    password: hashedPassword,
  });
  return await user.save();
}

export async function updateUser(userId, updateData) {
  return await User.findByIdAndUpdate({ _id: userId }, updateData, {returnDocument: 'after'});
}
