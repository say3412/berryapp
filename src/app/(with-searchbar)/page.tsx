'use client'; // 원래 서버 컴포넌트였으나, 클라이언트 컴포넌트로 변경해줌

export default function Home() {
  console.log('index page component');
  return (
    <div>
      <h1>index page</h1>
      <button onClick={()=> console.log('클라이언트 컴포넌트로 변경해줌')}>button</button> 
    </div>
  );
}
