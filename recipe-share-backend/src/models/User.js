import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';


const userSchema = new mongoose.Schema({
name: { type: String, required: true },
email: { type: String, required: true, unique: true, lowercase: true },
passwordHash: { type: String, required: true },
favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Recipe' }],
}, { timestamps: true });


userSchema.methods.comparePassword = function (plain) {
return bcrypt.compare(plain, this.passwordHash);
};


userSchema.statics.hashPassword = async function (plain) {
const salt = await bcrypt.genSalt(10);
return bcrypt.hash(plain, salt);
};


export default mongoose.model('User', userSchema);
