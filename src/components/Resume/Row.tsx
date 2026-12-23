import type { ReactNode } from 'react';

// One line of the resume: a short label (dates, group, course number), then the details.
const Row = ({ label, children }: { label: ReactNode; children: ReactNode }) => (
  <div className="row">
    <div className="row-label">{label}</div>
    <div className="row-body">{children}</div>
  </div>
);

export default Row;
