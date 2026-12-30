import RoommateProfile from "../models/RoommateProfile.js";
import User from "../models/User.js";
import { matchScore } from "../utils/matching.js";
import { HttpError } from "../utils/httpError.js";

const mine = (user) => RoommateProfile.findOne({ user: user._id });

const save = (data, user) =>
    RoommateProfile.findOneAndUpdate({ user: user._id }, { ...data, user: user._id },
        { upsert: true, returnDocument: "after", runValidators: true });

const matches = async (user) => {
    const me = await mine(user);
    if (!me) throw new HttpError(400, "Create your roommate profile first.");
    const active = await User.find({ isActive: true, _id: { $ne: user._id } }).distinct("_id");
    const others = await RoommateProfile.find({ user: { $in: active }, city: me.city, isVisible: true })
        .limit(500).populate("user", "name profileImageUrl verification");
    return others
        .map((other) => ({ profile: other, score: matchScore(me, other) }))
        .filter((m) => m.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 30);
};

export default { mine, save, matches };
