const WebSocket = require("ws");

// 创建WebSocket服务器，监听8080端口
const wss = new WebSocket.Server({ port: 8080 });

console.log("WebSocket服务器已启动，监听端口8080");

// 监听连接事件
wss.on("connection", (ws) => {
  console.log("新客户端已连接");

  // 向客户端发送欢迎消息
  ws.send("欢迎连接到WebSocket服务器！");

  // 监听客户端消息
  ws.on("message", (message) => {
    console.log(`收到客户端消息: ${message}`);

    // 广播消息给所有连接的客户端
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(`服务器广播: ${message}`);
      }
    });
  });

  // 监听断开连接事件
  ws.on("close", () => {
    console.log("客户端已断开连接");
  });

  // 监听错误事件
  ws.on("error", (error) => {
    console.error("WebSocket错误:", error);
  });
});
