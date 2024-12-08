import { sendLocation } from "./events/sendLocation.js";

const userSocketIDs = new Map();

const initSocket = (io) => {
    io.use((socket, next) => {
        return next();
    });

    io.on("connection", (socket) => {
        socket.on("sendLocation", (locationData) => {
            const { orderId, location, userId } = locationData;

            if (!orderId || !location || !userId) {
                return socket.emit("locationError", { error: "Invalid location data" });
            }

            try {
                // Find the target socket ID for the specified user
                const targetSocketId = userSocketIDs.get(userId.toString());
                // console.log(targetSocketId)
                if (targetSocketId) {
                    // Emit the location update to the target user
                    io.to(targetSocketId).emit("locationUpdate", { orderId, location });
                    sendLocation(orderId, location, userId);
                }

                // console.log(`Location data updated for order: ${orderId} location ${location}`);
            } catch (error) {
                console.error("Error updating location data:", error);
                socket.emit("locationError", { error: "Failed to update location data" });
            }
        });

        socket.on("disconnect", () => {
            if (user && user.id) {
                console.log(`User disconnected: ${user.id}`);
                userSocketIDs.delete(user.id.toString());
            }
        });
    });
};

export const getSockets = (users = []) => {
    const sockets = users.map((user) => userSocketIDs.get(user.toString()));
    return sockets;
};

export default initSocket;
