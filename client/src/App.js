import { useRef, useState, useEffect } from "react";
import "./App.css";
import { uploadFile } from "./services/api";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef();

  const logo =
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop";

  useEffect(() => {
    const getImage = async () => {
      if (file) {
        setLoading(true);

        const data = new FormData();
        data.append("name", file.name);
        data.append("file", file);

        try {
          let response = await uploadFile(data);
          setResult(response.path);
        } catch (error) {
          console.log(error);
        }

        setLoading(false);
      }
    };

    getImage();
  }, [file]);

  const onUploadClick = () => {
    fileInputRef.current.click();
  };

  return (
  <div className="container">
    <img src={logo} alt="banner" className="background" />

    <div className="overlay"></div>

    <div className="card">

      <div className="header">
        <h1>CloudShare</h1>

        <p className="subtitle">
          Plateforme distribuée de partage et de traitement de fichiers
        </p>
      </div>

      <div className="upload-box">
        <div className="upload-icon">☁️</div>

        <p className="file-text">
          {file
            ? file.name
            : "Sélectionnez un fichier à partager"}
        </p>

        <button onClick={onUploadClick}>
          {loading ? "Upload..." : "Uploader un fichier"}
        </button>

        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={(e) => setFile(e.target.files[0])}
        />
      </div>

      {result && (
        <div className="result-box">
          <p className="result-title">Lien de téléchargement</p>

          <a href={result} target="_blank" rel="noreferrer">
            {result}
          </a>
        </div>
      )}
    </div>
  </div>
);
}

export default App;