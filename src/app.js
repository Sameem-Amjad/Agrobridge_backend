import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import router from "./routes/main.routes.js";
import http from "http";
import expressSession from "express-session";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { Server } from "socket.io";
import initSocket from "./sockets/index.js";
// Required for __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export class App {
    constructor() {
        dotenv.config();
        this.app = express({ limit: '100mb' });
        this.http = new http.Server(this.app);

        this.io = new Server(this.http, {
            maxHttpBufferSize: 100 * 1024 * 1024,
            withCredentials: true,
            transports: ["websocket", "polling"],
            // cors: {
            //     origin: ["http://127.0.0.1:5500", "*"],
            // },
        });

        this.PORT = 8000;
        this.initMiddleware();
        this.initRoutes();
        this.initSocketIO();
    }

    initMiddleware() {
        this.app.use(cors({
            origin: '*',  // Allow requests from all origins
            methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
            allowedHeaders: 'Content-Type, Authorization',  // You can add other allowed headers if needed
        }));
        this.app.use(express.json());
    }

    initRoutes() {
        const publicPath = path.join(__dirname, "..", "public");
        this.app.use(express.static(publicPath));
        // console.log("fgh")
        this.app.use("/", router);
    }

    initSocketIO() {
        initSocket(this.io);
    }

    createServer() {
        this.http.listen(this.PORT, () => {
            console.log("Server started at port 8000");
        });
    }
}
