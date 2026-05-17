import User from "./user.model.js";

const createUser = async (payload: any) => {
    return User.create(payload);
};

const findUserByEmail = async (email: string) => {
    return User.findOne({ email }).select("+password");
};

const findUserWithoutPassword = async (email: string) => {
    return User.findOne({ email });
};

const findUserByEmailOnly = async (email: string) => {
    return User.findOne({ email });
};

const saveUser = async (user: any) => {
    return user.save();
};

const updateRefreshToken = async (userId: string, refreshToken: string) => {
    return User.findByIdAndUpdate(userId, { refreshToken }, { returnDocument: "after", })
}

const findUserById = async (userId: string) => {
    return User.findById(userId);
};

const updateUser = async (userId: string, payload: any) => {
    return User.findByIdAndUpdate(userId, payload, { returnDocument: "after", }
    );
};

export default { createUser, findUserByEmail, findUserWithoutPassword, findUserByEmailOnly, saveUser, updateRefreshToken, findUserById, updateUser };