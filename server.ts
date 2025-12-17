import "dotenv/config";

const port: string | number | undefined = process.env.PORT || 4000;
import app from "./app/app";

app.listen(port, ()=>{
    console.log(`Server is running`)
    process.env.NODE !== "production" && console.log(`Local: http://127.0.0.1:${port}`);
    // console.log(`Network: http://localhost:${port}`);
});