
import { ShieldCheck } from 'lucide-react'

const roles = [
  {
    name: 'Administrator',
    description: 'Workspace and user administration',
    read: 'All authorised collections',
    manage: 'Yes',
    users: 'Yes',
  },
  {
    name: 'Human Resources',
    description: 'Employee and HR knowledge',
    read: 'HR and shared documents',
    manage: 'Department only',
    users: 'No',
  },
  {
    name: 'Engineering',
    description: 'Technical and engineering knowledge',
    read: 'Engineering and shared documents',
    manage: 'Department only',
    users: 'No',
  },
  {
    name: 'Finance',
    description: 'Financial policies and procedures',
    read: 'Finance and shared documents',
    manage: 'Department only',
    users: 'No',
  },
  {
    name: 'Employee',
    description: 'General organisational knowledge',
    read: 'Shared documents',
    manage: 'No',
    users: 'No',
  },
]

export default function AccessControl() {
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="overline">SECURITY ADMINISTRATION</span>
          <h1>Access Control</h1>
          <p>
            Manage the planned role-based permission model.
          </p>
        </div>

        <span className="tag">Design preview</span>
      </div>

      <div className="notice">
        <ShieldCheck size={23} />
        <div>
          <strong>Role-based access control</strong>
          <p>
            This table describes the intended permissions.
            These permissions are not enforced yet.
            Backend authorisation will be implemented
            in Phases 3 and 7.
          </p>
        </div>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <h3>Planned workspace roles</h3>
          <span className="tag">{roles.length} roles</span>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Role</th>
                <th>Document access</th>
                <th>Manage documents</th>
                <th>Manage users</th>
              </tr>
            </thead>

            <tbody>
              {roles.map((role) => (
                <tr key={role.name}>
                  <td>
                    <strong>{role.name}</strong>
                    <div className="muted small-text">
                      {role.description}
                    </div>
                  </td>
                  <td>{role.read}</td>
                  <td>{role.manage}</td>
                  <td>{role.users}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
