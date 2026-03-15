import User from "../models/User.js";
import { enAtbash } from "../utils/enAtbash.js";


export async function createUser(agentCode, fullName, role, password) {
    const existing = await User.findOne({ agentCode });
    if (existing) {
        const err = new Error("agentCode already taken");
        err.status = 409;
        throw err;
    }
    const initialPasswordHint = password || enAtbash(fullName);
    const newUser = await User.create({
        agentCode,
        fullName,
        role,
        passwordHash: initialPasswordHint,
    });
    
    return {
        user: {
            id: newUser._id,
            agentCode: newUser.agentCode,
            fullName: newUser.fullName,
            role: newUser.role,
            passwordHash: initialPasswordHint,
        },
    };
}

export async function listUsers() {
  const users = await User.find({}).lean();
  return users.map((user) => ({
    id: user._id,
    agentCode: user.agentCode,
    fullName: user.fullName,
    role: user.role,
    createdAt: user.createdAt,
  }));
}
// הוסיפי לקובץ src/services/userService.js
export async function getUserByAgentCode(agentCode) {
  const user = await User.findOne({ agentCode });
  if (!user) return null;
  return {
    id: user._id,
    agentCode: user.agentCode,
    fullName: user.fullName,
    role: user.role
  };
}