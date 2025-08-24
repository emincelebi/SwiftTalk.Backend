import express from 'express';
import { json } from 'body-parser';
import http from 'http';
import { Server } from 'socket.io';
import authRoutes from './routes/authRoutes';
import conversationsRoutes from './routes/conversationsRoutes';
import messagesRoutes from './routes/messagesRoutes';
import { saveMessage } from './controllers/messageController';
import contactsRoutes from './routes/contactsRoutes';

const app = express();

const server = http.createServer(app);

// JSON ve URL encoded middleware
app.use(json());
app.use(express.urlencoded({ extended: true }));

const io = new Server(server, {
    cors: {
        origin: '*',
    },
});

// Routes
app.use('/auth', authRoutes);
app.use('/conversations', conversationsRoutes);
app.use('/messages', messagesRoutes);
app.use('/contacts', contactsRoutes);

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('joinConversation', (conversationId) => {
        socket.join(conversationId);
        console.log(`User ${socket.id} joined conversation ${conversationId}`);
    });

    socket.on('sendMessage', async (data) => {
        const { conversationId, senderId, content } = data;
        try {
            const savedMessage = await saveMessage(conversationId, senderId, content);
            console.log('Message saved:', savedMessage);
            io.to(conversationId).emit('newMessage', savedMessage);

            io.emit('conversationUpdated', {
                conversationId,
                lastMessage: savedMessage.content,
                lastMessageTime: savedMessage.createdAt,

            });
        } catch (error) {
            console.error('Error sending message:', error);
        }
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
