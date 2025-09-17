import React from "react";
import { Link } from "react-router-dom";
import { AdminRoutes } from "../../router/adminRoutes";

interface AdminLinkProps {
  to: AdminRoutes;
  children: React.ReactNode;
  className?: string;
}

const AdminLink: React.FC<AdminLinkProps> = ({ to, children, className }) => {
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
};

export default AdminLink;
