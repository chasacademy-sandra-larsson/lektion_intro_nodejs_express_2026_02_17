import express from "express"
import type { Request, Response } from "express"
import cors from "cors"


const PORT = 3001;

// Initirera vår app
const app = express();

// Middleware 
app.use(cors()) // Tillåter att göra request från andra domäner. D.v.s ni kan fetcha från er frontend utan problem!
app.use(express.json()) // Behövs för att kunna parsa JSON i body


// Routes
app.get("/hello", (request: Request, response: Response) => {
    response.json({ message: "Hello World"});
});

app.post("/whatever", (request: Request, response: Response) => {     

    // Vi skickar data från klienten till server på requestens body
    const {name, message} = request.body;

    //Egentligen vill vi här kunna spara detta till en databas, men vi loggar bara ut det nu
    console.log(name, message);

    response.status(200);
    response.json({ message: `The data in the body is ${name} ${message}`});

});

app.put("/whatever/:id", (request: Request, response: Response) => {

    const {id} = request.params;

    const {update} = request.body;
    console.log(id, update);
    response.status(200);
    response.json({ message: `Updated ${id} with ${update}`});

});

app.delete("/whatever/:id", (request: Request, response: Response) => {

    const { id } = request.params;
    console.log(`The item to delete is ${id}`);
    response.status(200);
    response.json({message: "Item successfully deleted"})
 
})



// Hanterar alla routes som inte är definerade
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});


// Server körs
app.listen(PORT, () => {
    console.log(`Server is running on port localhost:${PORT}`)
})





