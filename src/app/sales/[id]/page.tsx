export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const {id} = await params;
  return (
    <div>
      <h1>No.{id}. Product Details</h1>
    </div>
  );
}
