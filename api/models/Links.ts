import mongoose from 'mongoose';

const LinkSchema = new mongoose.Schema({
    shortUrl: {
        type: String,
        required: true,
    },
    originalUrl: {
        type: String,
        required: true,
    }
});

const Link = mongoose.model('Link', LinkSchema);
export default Link;