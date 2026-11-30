// The real access rules from Ajaia Docs (src/lib/permissions.ts).
const ACTIONS = ["read", "edit", "rename", "share", "delete"];
const ROWS = [
  ["Owner", ["read", "edit", "rename", "share", "delete"]],
  ["Editor", ["read", "edit"]],
  ["Viewer", ["read"]],
  ["Stranger", null],
];

export default function AclMatrix() {
  return (
    <div className="demo">
      <div className="kicker" style={{ marginBottom: 12 }}>Server response by role</div>
      <table className="acl">
        <caption className="sr-only">What each role gets back for each action</caption>
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">Role</span></th>
            {ACTIONS.map((a) => <th scope="col" key={a}>{a}</th>)}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([role, allowed]) => (
            <tr key={role}>
              <th scope="row">{role}</th>
              {ACTIONS.map((a) => {
                const code = !allowed ? "404" : allowed.includes(a) ? "ok" : "403";
                return (
                  <td key={a} data-code={code}>
                    {code === "ok" ? <span aria-label="allowed">✓</span> : code}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="sync-cap">Strangers get 404, so a document&apos;s existence is never revealed. No session gets 401.</div>
    </div>
  );
}
