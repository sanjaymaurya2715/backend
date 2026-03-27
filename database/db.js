import mongoose from 'mongoose'
const DBURL="mongodb+srv://admin:precursor@precursor.iodtuto.mongodb.net/precursorAI"
const connect_DB=async ()=>{
try {
    const conn = await mongoose.connect(`${DBURL}`)
    console.log("connection stasblished with mongoo db ");
    
} catch (error) {
    console.log(error.message);
}

}
export default connect_DB