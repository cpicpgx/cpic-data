-- Importers delete and re-insert every change_log row for their data type on each run, which wiped out the
-- deployedrelease values set in V69. This ledger records which release each change shipped in, keyed by the
-- content of the change, and lives outside the reach of the importers. A trigger copies the release back onto
-- change_log rows as they are (re-)inserted.
--
-- The release process (src/main/node/release/release-notes.mjs) lists rows where deployedrelease is null in the
-- release notes, then records them here once the release succeeds.

create table change_log_release
(
    type            text not null,
    entityid        text,
    date            date not null,
    note            text not null,
    deployedrelease text not null
);
create unique index change_log_release_key on change_log_release (type, coalesce(entityid, ''), date, note);

comment on table change_log_release is 'Ledger of which release each change_log entry was deployed in, matched to change_log by type, entityid, date, and note. Maintained by the release process, not the importers.';
comment on column change_log_release.type is 'The type of data changed, matches change_log.type';
comment on column change_log_release.entityid is 'The ID of the entity changed, matches change_log.entityid, optional';
comment on column change_log_release.date is 'The date of the change, matches change_log.date';
comment on column change_log_release.note is 'The note describing the change, matches change_log.note';
comment on column change_log_release.deployedrelease is 'The release tag (e.g. v1.62.0) this change was deployed with';

grant select on change_log_release to web_anon;


create or replace function change_log_lookup_release() returns trigger as
$$
begin
    if tg_op = 'UPDATE'
        and new.type is not distinct from old.type
        and new.entityid is not distinct from old.entityid
        and new.date is not distinct from old.date
        and new.note is not distinct from old.note then
        -- content unchanged, keep whatever release is already assigned
        return new;
    end if;

    if tg_op = 'INSERT' and new.deployedrelease is not null then
        return new;
    end if;

    select r.deployedrelease into new.deployedrelease
    from change_log_release r
    where r.type = new.type
      and coalesce(r.entityid, '') = coalesce(new.entityid, '')
      and r.date = new.date
      and r.note = new.note;
    return new;
end;
$$ language plpgsql;

create trigger change_log_release_lookup
    before insert or update on change_log
    for each row execute procedure change_log_lookup_release();


-- Backfill: every change_log row present when this migration runs is assumed to be already released (run it on a
-- DB restored from the latest published dump, before importing new data). Each row is attributed to the first
-- release tagged on or after its date, the same approximation V69 used, capped at v1.61.0.
with tags(tag, tagged) as (
    values
        ('v0.1', '2018-10-09'::date),
        ('v0.2', '2018-12-11'::date),
        ('v0.3', '2019-01-14'::date),
        ('v0.3.1', '2019-01-14'::date),
        ('v0.4', '2019-04-12'::date),
        ('v0.5', '2019-05-03'::date),
        ('v0.6', '2020-05-17'::date),
        ('v0.7', '2020-07-04'::date),
        ('v0.8', '2020-08-14'::date),
        ('v0.8.1', '2020-08-16'::date),
        ('v0.9', '2020-09-15'::date),
        ('v0.10', '2020-09-30'::date),
        ('v0.11', '2020-10-28'::date),
        ('v1.0', '2020-11-04'::date),
        ('v1.1', '2021-01-07'::date),
        ('v1.2', '2021-03-24'::date),
        ('v1.3', '2021-04-15'::date),
        ('v1.4', '2021-05-05'::date),
        ('v1.5', '2021-05-19'::date),
        ('v1.6', '2021-06-13'::date),
        ('v1.7', '2021-07-09'::date),
        ('v1.8', '2021-08-18'::date),
        ('v1.9', '2021-09-09'::date),
        ('v1.10', '2021-10-22'::date),
        ('v1.11', '2021-12-02'::date),
        ('v1.12', '2021-12-07'::date),
        ('v1.13', '2022-02-16'::date),
        ('v1.14', '2022-02-18'::date),
        ('v1.15', '2022-03-09'::date),
        ('v1.15.1', '2022-03-11'::date),
        ('v1.16', '2022-03-23'::date),
        ('v1.17', '2022-04-07'::date),
        ('v1.17.0', '2022-04-07'::date),
        ('v1.17.1', '2022-04-07'::date),
        ('v1.18.0', '2022-06-10'::date),
        ('v1.18.1', '2022-06-14'::date),
        ('v1.18.2', '2022-06-14'::date),
        ('v1.18.3', '2022-06-14'::date),
        ('v1.18.4', '2022-06-14'::date),
        ('v1.18.5', '2022-06-14'::date),
        ('v1.18.6', '2022-06-14'::date),
        ('v1.18.7', '2022-06-14'::date),
        ('v1.18.8', '2022-06-14'::date),
        ('v1.18.9', '2022-06-14'::date),
        ('v1.18.10', '2022-06-14'::date),
        ('v1.18.11', '2022-06-14'::date),
        ('v1.18.12', '2022-06-14'::date),
        ('v1.18.13', '2022-06-14'::date),
        ('v1.18.14', '2022-06-14'::date),
        ('v1.18.15', '2022-06-14'::date),
        ('v1.18.16', '2022-06-14'::date),
        ('v1.18.17', '2022-06-14'::date),
        ('v1.18.18', '2022-06-14'::date),
        ('v1.18.19', '2022-06-14'::date),
        ('v1.18.20', '2022-06-14'::date),
        ('v1.19.0', '2022-08-15'::date),
        ('v1.19.1', '2022-08-25'::date),
        ('v1.20.0', '2022-09-14'::date),
        ('v1.21.0', '2022-10-04'::date),
        ('v1.21.1', '2022-10-20'::date),
        ('v1.21.2', '2022-10-24'::date),
        ('v1.21.3', '2022-10-31'::date),
        ('v1.21.4', '2022-12-20'::date),
        ('v1.21.5', '2022-12-20'::date),
        ('v1.21.6', '2022-12-21'::date),
        ('v1.22.0', '2023-01-26'::date),
        ('v1.22.1', '2023-01-31'::date),
        ('v1.22.2', '2023-02-03'::date),
        ('v1.23.0', '2023-02-27'::date),
        ('v1.23.1', '2023-03-09'::date),
        ('v1.24.0', '2023-03-23'::date),
        ('v1.25.0', '2023-04-12'::date),
        ('v1.26.0', '2023-06-05'::date),
        ('v1.27.0', '2023-07-12'::date),
        ('v1.28.0', '2023-07-13'::date),
        ('v1.29.0', '2023-08-01'::date),
        ('v1.30.0', '2023-08-07'::date),
        ('v1.31.0', '2023-09-01'::date),
        ('v1.31.1', '2023-09-26'::date),
        ('v1.32.0', '2023-10-02'::date),
        ('v1.33.0', '2023-10-24'::date),
        ('v1.34.0', '2023-12-15'::date),
        ('v1.35.0', '2023-12-18'::date),
        ('v1.36.0', '2023-12-21'::date),
        ('v1.37.0', '2024-01-12'::date),
        ('v1.38.0', '2024-02-15'::date),
        ('v1.39.0', '2024-03-28'::date),
        ('v1.40.0', '2024-05-10'::date),
        ('v1.40.1', '2024-07-11'::date),
        ('v1.41.0', '2024-07-25'::date),
        ('v1.42.0', '2024-10-03'::date),
        ('v1.42.1', '2024-10-16'::date),
        ('v1.42.2', '2024-10-16'::date),
        ('v1.42.3', '2024-10-18'::date),
        ('v1.43.0', '2024-11-05'::date),
        ('v1.44.0', '2025-03-07'::date),
        ('v1.45.0', '2025-05-14'::date),
        ('v1.46.0', '2025-05-30'::date),
        ('v1.47.0', '2025-06-16'::date),
        ('v1.48.0', '2025-08-13'::date),
        ('v1.49.0', '2025-08-21'::date),
        ('v1.50.0', '2025-08-26'::date),
        ('v1.51.0', '2025-09-08'::date),
        ('v1.52.0', '2025-09-25'::date),
        ('v1.53.0', '2025-10-20'::date),
        ('v1.53.1', '2025-10-27'::date),
        ('v1.53.2', '2025-10-27'::date),
        ('v1.54.0', '2026-02-03'::date),
        ('v1.55.0', '2026-03-13'::date),
        ('v1.56.0', '2026-04-30'::date),
        ('v1.57.0', '2026-05-11'::date),
        ('v1.58.0', '2026-05-14'::date),
        ('v1.59.0', '2026-06-17'::date),
        ('v1.59.1', '2026-06-17'::date),
        ('v1.60.0', '2026-08-07'::date),
        ('v1.60.1', '2026-08-12'::date),
        ('v1.61.0', '2026-10-26'::date)
)
insert into change_log_release (type, entityid, date, note, deployedrelease)
select distinct on (l.type, coalesce(l.entityid, ''), l.date, l.note)
    l.type, l.entityid, l.date, l.note,
    coalesce(
        (select t.tag from tags t where t.tagged >= l.date order by t.tagged, t.tag limit 1),
        'v1.61.0'
    )
from change_log l
order by l.type, coalesce(l.entityid, ''), l.date, l.note;

update change_log l set deployedrelease = r.deployedrelease
from change_log_release r
where r.type = l.type
  and coalesce(r.entityid, '') = coalesce(l.entityid, '')
  and r.date = l.date
  and r.note = l.note;
