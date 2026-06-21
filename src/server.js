import app from "./app";
import { env } from "./config/env";


const port = env.port || 5500;

app.listen(port,()=>{
    console.log(`server is running at http://localhost:${port}`)
})