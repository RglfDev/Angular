import mongoose from 'mongoose';


const connectDB = (): void => {
    //Guardamos la variable de entorno del URI de MongoDB en una constante
  const uri = process.env.MONGO_URI;

  //Y comprobamos que este definida, si no lo está, mostramos un error y salimos del proceso
  if (!uri) {
    console.error('MONGO_URI is not defined in .env');
    process.exit(1);
  }

  //Si el URI está definido, intentamos conectar a MongoDB usando mongoose.connect(uri).
  //  Si la conexión es exitosa, mostramos un mensaje de éxito. Si hay un error, lo
  //  mostramos y salimos del proceso.
  mongoose.connect(uri)
    .then(() => console.log('MongoDB connected'))
    .catch((error) => {
      console.error('MongoDB connection error:', error);
      process.exit(1);
    });
};

export default connectDB;