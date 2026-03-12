import {
  Button,
  Input,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from './components'

export function App() {
  return (
    <div className="page">
      <header className="header">
        <h1 className="title">Seller Price Edit MVP</h1>
        <p className="subtitle">Phase 2: UI kit (Button, Input, Modal, Table)</p>
      </header>

      <main className="content">
        <section className="card" aria-label="Status">
          <div className="cardTitle">App is running</div>
          <div className="cardBody">
            Next phases will add the goods list, mock API, and price edit flow.
          </div>
        </section>

        <section className="card" aria-label="UI kit preview">
          <div className="cardTitle">UI kit</div>
          <div className="cardBody" style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
          </div>
        </section>

        <section className="card" aria-label="Table preview">
          <div className="cardTitle">Table</div>
          <Table aria-label="Sample goods" caption="Sample table">
            <TableHead>
              <TableRow>
                <TableHeaderCell>Part number</TableHeaderCell>
                <TableHeaderCell>Description</TableHeaderCell>
                <TableHeaderCell>Price</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>PN-001</TableCell>
                <TableCell>Sample part</TableCell>
                <TableCell>99.00</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </section>
      </main>
    </div>
  )
}

