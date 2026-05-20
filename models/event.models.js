const mongoose = require("mongoose")

const eventSchema = new mongoose.Schema({
    eventCategory: {
        type: String,
        enum: ["Tech Conference", "Design Workshop", "Marketing Seminar", "Business Conference and Networking", "Finance Conference", "Photography Conference"],
        required: true,
    },
    type: {
        type: String,
        enum: ["Online Event", "Offline Event"],
        required: true,
    },
    details: {
        description: String,
        eventFromDate: {
            type: String,
            required: true,
        },
        eventToDate: {
            type: String,
            required: true,
        },
        venue: String,
        cost: {
            type: Number,
            default: 0,
        },
        hostedBy: {
            type: String,
            enum: ["Marketing Experts", "Tech Experts", "Design Experts", "Business Experts", "Finance Experts" ,"Photography Experts"],
            required: true,
        }
    },
    speakers: [{
        name: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            required: true,
            enum: ["Marketing Manager", "SEO Specialist", "Programing Influencer", "Design Specialist", "Business Analyst", "Finance Guru", "Photography Specialist"],
            default: "Guest Speaker"
        },
        image: {
            type: String
        }
    }],
    dressCode: {
        type: String,
        enum: ["Casual", "Formal", "Smart Casual"],
        default: "Casual"
    },
    ageRestriction: {
        type: String,
        enum: ["18 and Above", "Below 60", "No Restriction"],
        default: "No Restriction"
    },
    eventTags: [{
        type: String,
        enum: ["marketing", "digital", "tech", "design", "business", "finance", "photography"],
    }],
    imageUrl: String,
    },
    { timestamps: true}
)

const Event = mongoose.model("Event", eventSchema)

module.exports = Event