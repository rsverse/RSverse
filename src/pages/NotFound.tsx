import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-[70vh] w-full items-center justify-center px-4 py-16">
      <div className="text-center space-y-4">
        <h1 className="font-display text-5xl font-bold text-primary">404</h1>
        <p className="text-lg text-muted-foreground">Page not found</p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button asChild>
            <Link to="/">Return to Home</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/internships">Browse Internships</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
