export async function getCountries() {
  try {
    const response = await fetch(
      "https://www.apicountries.com/countries"
    );

    const data = await response.json();

    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}