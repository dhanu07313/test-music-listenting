-- Simple Query: Analyze Music Listening Trends by Genre for the Last 30 Days
-- Hypothetical Table: user_listens
-- Columns: 
--   event_id (UUID)
--   user_id (INT)
--   track_title (VARCHAR)
--   artist_name (VARCHAR)
--   genre (VARCHAR)
--   listen_timestamp (DATETIME)
--   duration_seconds (INT)
--   skipped (BOOLEAN)

SELECT 
    genre,
    COUNT(*) AS total_plays,
    COUNT(DISTINCT user_id) AS unique_listeners,
    ROUND(AVG(duration_seconds) / 60.0, 2) AS avg_listen_duration_minutes,
    SUM(CASE WHEN skipped = TRUE THEN 1 ELSE 0 END) * 100.0 / COUNT(*) AS skip_rate_percentage
FROM 
    user_listens
WHERE 
    listen_timestamp >= DATE('now', '-30 days')
GROUP BY 
    genre
ORDER BY 
    total_plays DESC;
