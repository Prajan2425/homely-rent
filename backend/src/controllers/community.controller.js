import chat from "../services/chat.service.js";
import roommates from "../services/roommate.service.js";
import posts from "../services/post.service.js";

export default {
  startChat: async (req, res) =>
    res.status(201).json(await chat.start(req.body, req.user)),
  conversations: async (req, res) => res.json(await chat.list(req.user)),

  messages: async (req, res) =>
    res.json(await chat.messages(req.params.id, req.query, req.user)),

  sendMessage: async (req, res) =>
    res
      .status(201)
      .json(await chat.send(req.params.id, req.body.text, req.user)),

  myRoommateProfile: async (req, res) =>
    res.json(await roommates.mine(req.user)),

  saveRoommateProfile: async (req, res) =>
    res.json(await roommates.save(req.body, req.user)),

  matches: async (req, res) => res.json(await roommates.matches(req.user)),

  listPosts: async (req, res) => res.json(await posts.list(req.query)),

  getPost: async (req, res) => res.json(await posts.getBySlug(req.params.slug)),

  createPost: async (req, res) =>
    res.status(201).json(await posts.create(req.body, req.file, req.user)),

  updatePost: async (req, res) =>
    res.json(await posts.update(req.params.id, req.body, req.file)),

  removePost: async (req, res) => res.json(await posts.remove(req.params.id)),
};
