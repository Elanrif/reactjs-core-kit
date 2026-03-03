import React from "react";
import AdminPanel from "./admin-panel";
import LoginForm from "./login-form";

interface ConditionalRenderingProps {
  isLoggedIn: boolean;
}

export default function ConditionalRendering({
  isLoggedIn,
}: ConditionalRenderingProps) {
  // Première manière : Utilisation d'une variable intermédiaire
  let content;
  if (isLoggedIn) {
    content = <AdminPanel />;
  } else {
    content = <LoginForm />;
  }

  return (
    <div className="space-y-4">
      {/* Première manière */}
      <div>
        <h3 className="font-bold">Première manière :</h3>
        <div>{content}</div>
      </div>

      {/* Deuxième manière : Opérateur ternaire */}
      <div>
        <h3 className="font-bold">Deuxième manière :</h3>
        <div>{isLoggedIn ? <AdminPanel /> : <LoginForm />}</div>
      </div>

      {/* Troisième manière : Rendu conditionnel avec && */}
      {isLoggedIn && (
        <div>
          <h3 className="font-bold">Troisième manière :</h3>
          <div>{isLoggedIn && <AdminPanel />}</div>
        </div>
      )}
    </div>
  );
}
