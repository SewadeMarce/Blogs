export function meta() {
  return [
    { title: "Accueil - Mon App" },
    { name: "description", content: "Bienvenue sur mon application !" },
  ];
}


export default function Home() {
  return  (
    <div>
      <h1>Bienvenue sur mon app !</h1>
      <p>Ceci est la page d'accueil.</p>
    </div>
  );
  
}
