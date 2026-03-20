import  mongoose from "mongoose";

export async function connectDB(uri) {
    try {
        await mongoose.connect(uri)
        console.log("conectado a MongoDB")
    }catch(err) {
        console.error("error en la conexion a Mongo", err.message )
        process.exit(1)
    }
}