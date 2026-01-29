const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

const app = express();
const PORT = 5501;

app.use(express.json());

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  
  next();
});

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(__dirname, 'img', 'heroes');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const originalName = file.originalname.replace(/[^a-zA-Z0-9.]/g, '_');
    cb(null, uniqueSuffix + '-' + originalName);
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 
  }
});

const dataDir = path.join(__dirname, 'data');
const imgDir = path.join(__dirname, 'img');
const heroesImgDir = path.join(__dirname, 'img', 'heroes');

if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(imgDir)) fs.mkdirSync(imgDir, { recursive: true });
if (!fs.existsSync(heroesImgDir)) fs.mkdirSync(heroesImgDir, { recursive: true });

app.get("/test", (req, res) => {
  res.send("Hello World");
});

app.post("/saveHero", upload.single('photo'), (req, res) => {
  try {
    console.log("Получен запрос на /saveHero");
    console.log("Файл:", req.file);
    console.log("Тело запроса:", req.body);

    const raw = req.body;
    const filePath = path.join(__dirname, "data", "heroes.json");

    let heroes = [];
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, "utf8");
      if (data.trim()) {
        heroes = JSON.parse(data);
      }
    }

    let lastId = 0;
    if (heroes.length > 0) {
      lastId = Math.max(...heroes.map(h => parseInt(h.id) || 0));
    }
    const newId = String(lastId + 1);

    const hero = {
      id: newId,
      surname: raw.field1 || "",
      name: raw.field2 || "",
      patronymic: raw.field3 || "",
      birthDate: raw.field4 || "",
      deathDate: raw.field5 || "",
      birthPlace: raw.field6 || "",
      rank: raw.field7 || "",
      servicePlace: raw.field9 || "",
      militaryPath: raw.field10 || "",
      awards: raw.field11 || "",
      achievements: raw.field12 || "",
      treePlace: "",
      tree: "",
      coordinates: "",
      initiative: "",
      videoLink: "",
      addedAt: new Date().toISOString() 
    };

    if (req.file) {
      hero.photo = `/img/heroes/${req.file.filename}`;
    } else {
      hero.photo = "";
    }

    heroes.push(hero);

    fs.writeFile(filePath, JSON.stringify(heroes, null, 2), (err) => {
      if (err) {
        console.error("Ошибка записи файла:", err);
        return res.status(500).json({ error: "Ошибка записи файла" });
      }
      res.json({ status: "success", hero });
    });
  } catch (error) {
    console.error("Ошибка сервера:", error);
    res.status(500).json({ error: "Ошибка сервера: " + error.message });
  }
});

app.post("/saveUser", (req, res) => {
  try {
    console.log("Получен запрос на /saveUser:", req.body);
    
    const user = req.body;
    const filePath = path.join(__dirname, "data", "user.json");

    fs.readFile(filePath, "utf8", (err, data) => {
      if (err && err.code !== "ENOENT") {
        console.error("Ошибка чтения файла:", err);
        return res.status(500).send("Ошибка чтения файла");
      }

      let users = [];
      if (!err && data) {
        try { 
          users = JSON.parse(data); 
        } catch (e) {
          console.error("Ошибка парсинга файла:", e);
          return res.status(500).send("Ошибка парсинга файла");
        }
      }

      users.push(user);

      fs.writeFile(filePath, JSON.stringify(users, null, 2), (err) => {
        if (err) {
          console.error("Ошибка записи файла:", err);
          return res.status(500).send("Ошибка записи файла");
        }
        res.send({ status: "success" });
      });
    });
  } catch (error) {
    console.error("Ошибка сервера:", error);
    res.status(500).send("Ошибка сервера: " + error.message);
  }
});

app.use('/img', express.static(path.join(__dirname, 'img')));
app.use(express.static(__dirname));

app.listen(PORT, () => console.log(`Сервер запущен на http://127.0.0.1:${PORT}`));