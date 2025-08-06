package AcostaKatia.backend.domain;

import java.util.Set;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToMany;

@Entity
public class Task {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String content;
	private boolean isCompleted;
	private boolean isActive;

	@ManyToMany
	private Set<Tag> tags;

	public Task() {
		super();
	}

	public Task(Long id, String content, boolean isCompleted, boolean isActive, Set<Tag> tags) {
		super();
		this.id = id;
		this.content = content;
		this.isCompleted = isCompleted;
		this.isActive = isActive;
		this.tags = tags;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getContent() {
		return content;
	}

	public void setContent(String content) {
		this.content = content;
	}

	public boolean isCompleted() {
		return isCompleted;
	}

	public void setCompleted(boolean isCompleted) {
		this.isCompleted = isCompleted;
	}

	public boolean isActive() {
		return isActive;
	}

	public void setActive(boolean isActive) {
		this.isActive = isActive;
	}

	public Set<Tag> getTags() {
		return tags;
	}

	public void setTags(Set<Tag> tags) {
		this.tags = tags;
	}

	@Override
	public String toString() {
		return "Task [id=" + id + ", content=" + content + ", isCompleted=" + isCompleted + ", isActive=" + isActive
				+ ", tags=" + tags + "]";
	}

}
