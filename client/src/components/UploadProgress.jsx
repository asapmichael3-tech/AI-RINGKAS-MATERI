function UploadProgress({ progress }) {

  return (

    <div className="w-full bg-gray-200 rounded-full h-3 mt-4">

      <div
        className="bg-blue-600 h-3 rounded-full transition-all"
        style={{
          width: `${progress}%`,
        }}
      />

    </div>

  );

}

export default UploadProgress;