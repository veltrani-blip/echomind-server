require("dotenv").config();

async function test() {

  try {

    const response = await fetch("https://api.openai.com/v1/models", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      }
    });

    const data = await response.json();

    console.log("Conexão com OpenAI OK");
    console.log(data);

  } catch (error) {

    console.error("Erro ao conectar com OpenAI:");
    console.error(error);

  }

}

test();