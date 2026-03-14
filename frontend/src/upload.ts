import axios from 'axios'
export const uploadFile= async (file:File)=>{
    const res= await axios.post("http://localhost:3000/v1/upload",{
        fileType:file.type
    })

    console.log(res.data);
     const uploadUrl=res.data.uploadUrl;
     const fileUrl=res.data.fileUrl;

      await fetch(uploadUrl, {
    method: "PUT",
    headers: {
      "Content-Type": file.type,
    },
    body: file,
  });

  return fileUrl
}