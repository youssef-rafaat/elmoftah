-- «المفتاح» — schema
-- Single-teacher platform: one row in teachers, students belong to it.
-- Access is only through the API routes (service role). RLS is on with no policies,
-- so the anon/public keys cannot read or write anything.

create extension if not exists pgcrypto;

create table if not exists teachers (
  id uuid primary key default gen_random_uuid(),
  name text not null default '',
  title text not null default '',
  subject text not null default '',
  grade text not null default '',
  phone text not null default '',
  platform_name text not null default 'المفتاح',
  password_hash text,
  created_at timestamptz not null default now()
);

create table if not exists students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null unique,
  code text not null,
  grade text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists lessons (
  id uuid primary key default gen_random_uuid(),
  unit text not null default '',
  title text not null,
  youtube_id text not null default '',
  description text not null default '',
  position int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists questions (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references lessons(id) on delete cascade,
  kind text not null check (kind in ('quiz', 'homework')),
  text text not null,
  choices jsonb not null default '[]'::jsonb,
  correct int not null default 0,
  position int not null default 0
);

create table if not exists submissions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references students(id) on delete cascade,
  lesson_id uuid not null references lessons(id) on delete cascade,
  kind text not null check (kind in ('quiz', 'homework')),
  answers jsonb not null default '[]'::jsonb,
  score int not null default 0,
  total int not null default 0,
  submitted_at timestamptz not null default now(),
  unique (student_id, lesson_id, kind)
);

create index if not exists questions_lesson_idx on questions(lesson_id, kind, position);
create index if not exists submissions_student_idx on submissions(student_id);
create index if not exists submissions_lesson_idx on submissions(lesson_id);

alter table teachers enable row level security;
alter table students enable row level security;
alter table lessons enable row level security;
alter table questions enable row level security;
alter table submissions enable row level security;
