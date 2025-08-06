package AcostaKatia.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import AcostaKatia.backend.domain.Tag;

public interface TagRepository extends JpaRepository<Tag, Long> {
	Tag findTagById(Long id);
}
