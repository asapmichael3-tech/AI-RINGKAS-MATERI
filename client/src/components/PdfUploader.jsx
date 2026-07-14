import { useDropzone } from "react-dropzone";

function PdfUploader({ onFileSelect }) {

  const { getRootProps, getInputProps } = useDropzone({

    accept: {
      "application/pdf": [".pdf"],
    },

    multiple: false,

    onDrop: (acceptedFiles) => {

      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }

    },

  });

  return (

    <div
      {...getRootProps()}
      className="border-2 border-dashed rounded-xl p-10 text-center cursor-pointer hover:border-blue-500 transition"
    >

      <input {...getInputProps()} />

      <p className="text-lg">
        📄 Drag & Drop PDF di sini
      </p>

      <p className="text-gray-500 mt-2">
        atau klik untuk memilih file
      </p>

    </div>

  );

}

export default PdfUploader;