-- CreateTable
CREATE TABLE "Session" (
    "SessionId" BIGSERIAL NOT NULL,
    "Name" CHAR(100) NOT NULL,

    CONSTRAINT "Session_pkey" PRIMARY KEY ("SessionId")
);
