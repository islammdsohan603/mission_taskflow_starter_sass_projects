import { db } from "./db/index";

const main=async()=>{
    try{
        const result=await db.execute<{now:Date}>("SELECT NOW() as now");
        console.log(result.rows)
    }catch(err){

        console.error("Database connection error:",err);
        process.exitCode=1;
    }
    finally{
        await db.$client.end();
    }
}

main();