import { Router } from "express";
import filesController from "../controller/files.controller.js";
import checkToken from "../middleware/checkToken.js";
import validation from "../middleware/validation.js";

const filesRouter=Router()
filesRouter
        .post("/api/files",checkToken,validation.createFile,filesController.createFile)
        .get("/api/files/one_user",checkToken,filesController.getUserFiles)
        .get("/files/:file_name",filesController.getFile)
        .delete("/api/files/:fileId",checkToken,filesController.deleteFile)
        .get("/api/all/files",filesController.getAllFiles)
        .get("/user/files/:userId",filesController.getUserVideos)
        .get("/api/file/download/:file_name",filesController.downloadFile)
        .put("/api/update/:fileId",checkToken,validation.updateFile,filesController.updateFile)
        
export default filesRouter