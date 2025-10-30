import express from "express";

const app = express();

app.get("/", async (req : any, res: any)=> {
	return res.send("GOOD...");
});

app.listen(3000,() => {
	console.log("Running");
})
