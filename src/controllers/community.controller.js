import chat from "../services/chat.service.js";
import roommates from "../services/roommate.service.js";
import posts from "../services/post.service.js";
import { match } from "node:assert";


    const startChat = async (req, res) => {
        res.status(201).json(await chat.start(req.body, req.user));
    };

   const conversations = async (req, res) => {
        res.json(await chat.list(req.user));
    };

   const messages = async (req, res) => {
    res.json(await chat.messages(req.params.id, req.query, req.user));
   };

   const sendMessage = async (req, res) => {
    res.status(201).json(await chat.send(req.params.id, req.body.text, req.user));
   };

    const myRoommateProfile = async (req, res) => {
        res.json(await roommates.mine(req.user));
    };

    const saveRoommateProfile = async (req, res) => {
        res.json(await roommates.save(req.body, req.user));
    };
    
    const matches = async (req, res) => {
        res.json(await roommates.matches(req.user));
    };

    const listPosts = async (req, res) => {
        res.json(await posts.list(req.query));
    };

    const getPost = async (req, res) => {
        res.json(await posts.getBySlug(req.params.slug));
    };

    const createPost = async (req, res) => {
        res.status(201).json(await posts.create(req.body, req.file, req.user));
    };

    const updatePost = async (req, res) => {
        res.json(await posts.update(req.params.id, req.body, req.file));
    };

    const removePost = async (req, res) => {
        res.json(await posts.remove(req.params.id));
    };

    export default{startChat, conversations, messages, sendMessage, myRoommateProfile, saveRoommateProfile,
        matches, listPosts, getPost, createPost, updatePost, removePost
    };
