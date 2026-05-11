export default function Layout({children}: {children: React.ReactNode}) {
    return (
        <div>
            <h2>설정 전용레이아웃</h2>
            {children}
        </div>
    );
}