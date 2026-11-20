export async function getData(data) {
  const url = "http://localhost:3001/api/v1/user/login";
  try {
    const reponse = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!reponse.ok) {
      throw new Error(`Statut de réponse : ${reponse.status}`);
    }

    const resultat = await reponse.json();
    console.log(resultat);
    return resultat;
  } catch (error) {
    console.error(error.message);
  }
}
