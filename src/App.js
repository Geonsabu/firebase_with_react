import React from 'react';
import app from './firebase/config';
import { getAuth ,createUserWithEmailAndPassword,signInWithEmailAndPassword} from 'firebase/auth';
import { getFirestore, collection, getDocs  } from 'firebase/firestore';

const auth = getAuth(app);
const db = getFirestore(app);

function App() {

  const getData = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "products"));

      querySnapshot.forEach((doc) => {
        console.log(doc.data());
      });
    } catch (error) {
      console.log(error);
    }
  };
  const createUser=async()=>{
    try{
   const userCredentials = await createUserWithEmailAndPassword(auth, 'geon1sabu@gmail.com', "Geon@1sabu.");
   console.log('successful');
   console.log(userCredentials.user);}
   catch(error){
     console.log(error);
     console.log('failed');
   }
  }
  const SignIn=async ()=>{
try{
const userCredebtials=await signInWithEmailAndPassword(auth,'geon18sabu@gmail.com', "Geon@18sabu");
console.log(userCredebtials.user);
console.log('successful');
}catch(error){
  console.log(error);
  console.log('failed');
}

  }
  return (
    <div>
      <button onClick={getData}>
        Button
      </button>
      <button onClick={createUser}>
        Create User
      </button>
      <button onClick={SignIn}>
        Sign In
      </button>
    </div>
  );    
  
}
export default App;