import { useState } from "react"
import { uploadFile } from "./upload";

function App() {

  const [inputfile, setInputFile] = useState<File | null>(null);
  const [Iurl, setUrl]=useState("")

  const handleUpload = async () => {
    if (!inputfile) return;

    const url = await uploadFile(inputfile);
    setUrl(url);

    console.log("Uploaded file URL:", url);
  };

  return (
    <div>
      <input
        type="file"
        onChange={(e) => {
          if (e.target.files) {
            setInputFile(e.target.files[0]);
          }
        }}
      />

      <button onClick={handleUpload}>submit</button>

      <div>
        <img src={`${Iurl}`} alt="" />
       </div> 
    </div>

    
  );
}

export default App;