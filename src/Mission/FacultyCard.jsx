import React from "react";
import { Button, Card } from "react-bootstrap";
import { FaLinkedin } from "react-icons/fa";

const FacultyCard = ({ faculty }) => {
  return (
    <Card className="w-[270px]">
      <Card.Img
        variant="top"
        src={faculty.imageUrl}
        className="p-4 w-[200px] h-[220px] rounded-md"
      />
      <Card.Body className="text-center">
        <Card.Title className="-translate-y-3">{faculty.name}</Card.Title>
        <Card.Text className="-translate-y-2">{faculty.position}</Card.Text>
        <div className="flex flex-col gap-2 -translate-y-2">
          <Button variant="primary" href={faculty.email}>
            Send Email
          </Button>
          <a href={faculty.linkedin}>
            <FaLinkedin className="size-6 mx-auto mt-2 text-black "></FaLinkedin>
          </a>
        </div>
      </Card.Body>
    </Card>
  );
};

export default FacultyCard;
