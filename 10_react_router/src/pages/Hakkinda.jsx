function Hakkinda() {
    return (
        <>
            <h2>Hakkında</h2>
            <p>Bu proje React Router'ın temel özelliklerini gösterir.</p>
            <table>
                <thead>
                    <tr><th>React Router</th><th>ASP.NET Core MVC</th></tr>
                </thead>
                <tbody>
                    <tr><td><code>&lt;Route path="urunler/:id"&gt;</code></td><td><code>MapControllerRoute("products/detail/{"{id}"}")</code></td></tr>
                    <tr><td><code>useParams()</code></td><td>Action parametresi <code>int id</code></td></tr>
                    <tr><td><code>useSearchParams()</code></td><td><code>[FromQuery]</code></td></tr>
                    <tr><td><code>&lt;Outlet /&gt;</code></td><td><code>@RenderBody()</code></td></tr>
                    <tr><td><code>useNavigate()</code></td><td><code>return RedirectToAction(...)</code></td></tr>
                    <tr><td>KorumaliRota</td><td><code>[Authorize]</code></td></tr>
                </tbody>
            </table>
        </>
    );
}

export default Hakkinda;
