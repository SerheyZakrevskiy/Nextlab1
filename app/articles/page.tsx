

export default async function ArticlesPage() {


	const res = await fetch("https://jsonplaceholder.typicode.com/posts");

	const data = await res.json();

  return (
    <div>
		<h1>{JSON.stringify(data)}</h1>
    </div>
  );
}
