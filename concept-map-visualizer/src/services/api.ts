import type { Message, KeyInsight } from '../types';

export interface ConceptMapData {
  dot: string;
  summary: string;
  keyInsights: KeyInsight[];
}

export const fetchConceptMapData = async (messages: Message[]): Promise<ConceptMapData> => {
  console.log('Fetching concept map data for messages:', messages);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  const sampleDot = `
  digraph {
    graph [rankdir="LR" bgcolor="transparent" fontname="Space Grotesk"];
    node [shape=box style="rounded" color="#92a4c9" fontcolor="#92a4c9" fontname="Space Grotesk"];
    edge [color="#92a4c9" fontcolor="#92a4c9" fontname="Space Grotesk"];

    subgraph cluster_0 {
      label = "Modern Web Application";
      style = "rounded";
      color = "#92a4c9";

      "Frontend" [shape=ellipse, style=solid, color="#135bec", fontcolor="#135bec"];
      "Backend" [shape=ellipse, style=solid, color="#135bec", fontcolor="#135bec"];
      "Database" [shape=ellipse, style=solid, color="#135bec", fontcolor="#135bec"];

      "Frontend" -> "Backend" [label="requests data", penwidth=5];
      "Backend" -> "Database" [label="manages data", penwidth=5];
    }

    subgraph cluster_1 {
      label = "User Interaction";
      style = "rounded";
      color = "#92a4c9";

      "User" [shape=box];
      "User Interface" [shape=box];

      "User" -> "User Interface" [penwidth=1 style=dashed label="hypothetical interaction"];
      "User Interface" -> "Frontend" [penwidth=1];
    }
  }
  `;

  const summary = "The conversation revolves around the core components of a modern web application, identifying the frontend, backend, and database as the primary elements. The user also explored the relationship between the user, the user interface, and the frontend.";

  const keyInsights: KeyInsight[] = [
    { id: '1', text: 'A modern web app consists of a frontend (client-side), a backend (server-side), and a database.' },
    { id: '2', text: 'Frontend frameworks like React, Vue, or Angular are commonly used for building user interfaces.' },
    { id: '3', text: 'The frontend is responsible for the user interface and user experience.' },
    { id: '4', text: 'The backend handles business logic, data processing, and communication with the database.' },
  ];

  return {
    dot: sampleDot,
    summary,
    keyInsights,
  };
};
