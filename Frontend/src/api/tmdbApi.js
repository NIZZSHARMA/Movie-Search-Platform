export async function getPersonImage(nconst) {
  const response = await fetch(
    `/tmdb/3/find/${nconst}?external_source=imdb_id`
  )

  if (!response.ok) {
    throw new Error(`TMDB request failed: ${response.status}`)
  }

  const data = await response.json()
  const person = data.person_results[0]

  if (!person) {
    return null
  }

  const imagesResponse = await fetch(
    `/tmdb/3/person/${person.id}/images`
  )

  if (!imagesResponse.ok) {
    throw new Error(`TMDB request failed: ${imagesResponse.status}`)
  }

  const images = await imagesResponse.json()
  const profile = images.profiles[0]

  if (!profile) {
    return null
  }

  return `https://image.tmdb.org/t/p/w300${profile.file_path}`
}