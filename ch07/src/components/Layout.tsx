import Login from "./Login";
import Logout from "./Logout";

export default function Layout() {
    const isLogin = true;
    const str = '메세지'
    const isActive = true;
    const test = !isLogin && <Logout />;
    return (
        <>
            <hr />
            {isLogin ? <h1>환영합니다{str}</h1> : <h1>거짓{str}</h1>}
            <div style={{
                background: isActive ? 'blue' : 'red',
            }} className={`main ${isActive ? 'active' : 'inactive'}`}>
                {isLogin ? <Login /> : <Logout />}
            </div>
            <hr />
            <div style={{ background: 'pink' }}>
                {isLogin && (<><Login /><Login /></>)}
                {test}
            </div>
        </>
    )
}