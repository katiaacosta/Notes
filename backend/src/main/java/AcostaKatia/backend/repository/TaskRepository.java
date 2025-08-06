package AcostaKatia.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import AcostaKatia.backend.domain.Task;

public interface TaskRepository extends JpaRepository<Task, Long> {
	Task findTaskById(Long id);
	List<Task> findByIsActiveTrue();
	List<Task> findByIsActiveFalse();
	
	@Query("SELECT t FROM Task t JOIN t.tags tag WHERE tag.id = :tagId")
    List<Task> findTasksByTagId(@Param("tagId") Long tagId);
}
