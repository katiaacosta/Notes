package AcostaKatia.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import AcostaKatia.backend.domain.Tag;
import AcostaKatia.backend.domain.Task;
import AcostaKatia.backend.dto.TagDTO;
import AcostaKatia.backend.mapper.TagMapper;
import AcostaKatia.backend.repository.TagRepository;
import jakarta.persistence.EntityNotFoundException;

@Service
public class TagService {

	@Autowired
	private TagRepository tagRepository;

	@Autowired
	private TagMapper tagMapper;

	@Transactional(readOnly = true)
	public List<TagDTO> getAll() {
		List<Tag> result = tagRepository.findAll();
		return tagMapper.tagsToTagDTOs(result);
	}

	@Transactional(readOnly = false)
	public TagDTO save(TagDTO tagDTO) {
		Tag tag = tagMapper.tagDTOToTag(tagDTO);
		tag = tagRepository.save(tag);
		TagDTO result = tagMapper.tagToTagDTO(tag);
		return result;
	}

	@Transactional(readOnly = true)
	public TagDTO findById(Long id) {
		Tag tag = tagRepository.findTagById(id);
		TagDTO result = tagMapper.tagToTagDTO(tag);
		return result;
	}

	@Transactional(readOnly = false)
	public TagDTO update(Long id, TagDTO tagDTO) {
		if (!tagRepository.existsById(id)) {
			throw new EntityNotFoundException("Tag not found with id: " + id);
		} else {
			Tag tag = tagMapper.tagDTOToTag(tagDTO);
			tag.setId(id);
			tag = tagRepository.save(tag);
			TagDTO result = tagMapper.tagToTagDTO(tag);
			return result;
		}
	}

	@Transactional(readOnly = false)
	public void delete(Long id) {
		if (!tagRepository.existsById(id)) {
			throw new EntityNotFoundException("Tag not found with id: " + id);
		}
		Tag tag = tagRepository.findTagById(id);

		for (Task task : tag.getTasks()) {
			task.getTags().remove(tag);
		}

		tagRepository.delete(tag);
	}

}
